#!/usr/bin/env bash
# Smoke test for ClinicSys: login, registration, CSRF, role access and the appointment flow.
# Usage: BASE=http://127.0.0.1:8080 bash smoke_test.sh
# Needs a fresh database with the demo accounts from seed_users.sql.
set -u
BASE="${BASE:-http://127.0.0.1:8080}"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
pass=0; fail=0
check() { # name expected actual
  if [ "$2" = "$3" ]; then echo "PASS  $1"; pass=$((pass+1)); else echo "FAIL  $1 (expected $2, got $3)"; fail=$((fail+1)); fi
}
# token <session> <page>: load a page in that session and print its CSRF token
token() { curl -s -c "$TMP/$1" -b "$TMP/$1" "$BASE/$2" | grep -o 'name="csrf_token" value="[^"]*"' | head -1 | sed 's/.*value="//;s/"$//'; }
# login <session> <email> <password>: prints "<code> <redirect>"
login() {
  local t; t=$(token "$1" index.php)
  curl -s -c "$TMP/$1" -b "$TMP/$1" -o "$TMP/$1.body" -w "%{http_code} %{redirect_url}" -X POST "$BASE/index.php" \
    --data-urlencode "email=$2" --data-urlencode "password=$3" --data-urlencode "csrf_token=$t"
}
code() { curl -s -o "$TMP/body" -w "%{http_code}" -b "$TMP/$1" "$BASE/$2"; }
# set_status <session> <appointment id> <status>
set_status() {
  local t; t=$(token "$1" appointments.php)
  curl -s -o /dev/null -c "$TMP/$1" -b "$TMP/$1" -X POST "$BASE/update_appointment_status.php" \
    --data-urlencode "appointment_id=$2" --data-urlencode "status=$3" --data-urlencode "csrf_token=$t"
}

echo "-- login and registration"
check "seeded admin logs in" "302 $BASE/dashboard.php" "$(login admin admin@clinicsys.com admin123)"
r=$(login bad admin@clinicsys.com wrong-password)
check "wrong password is rejected" "200 " "$r"
grep -q "Invalid email or password" "$TMP/bad.body" && check "rejection message shown" yes yes || check "rejection message shown" yes no
unique="smoke.$(date +%s)$RANDOM@example.com"
pw='p&s<1"x'
t=$(token reg register.php)
curl -s -c "$TMP/reg" -b "$TMP/reg" -o "$TMP/reg.body" -X POST "$BASE/register.php" \
  --data-urlencode "name=Smoke Test" --data-urlencode "email=$unique" --data-urlencode "phone=555-0000" \
  --data-urlencode "address=1 Test St" --data-urlencode "gender=Other" --data-urlencode "dob=1990-01-01" \
  --data-urlencode "password=$pw" --data-urlencode "confirm_password=$pw" --data-urlencode "csrf_token=$t"
grep -q "Registration successful" "$TMP/reg.body" && check "registration succeeds" yes yes || check "registration succeeds" yes no
check "special-character password logs in" "302 $BASE/dashboard.php" "$(login pat "$unique" "$pw")"
t=$(token short register.php)
curl -s -c "$TMP/short" -b "$TMP/short" -o "$TMP/short.body" -X POST "$BASE/register.php" --data-urlencode "name=Short" \
  --data-urlencode "email=short.$unique" --data-urlencode "dob=1990-01-01" --data-urlencode "password=abc" \
  --data-urlencode "confirm_password=abc" --data-urlencode "csrf_token=$t"
grep -q "at least 6 characters" "$TMP/short.body" && check "short password rejected" yes yes || check "short password rejected" yes no

echo "-- CSRF"
r=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/index.php" --data-urlencode "email=admin@clinicsys.com" --data-urlencode "password=admin123")
check "POST without a form token is refused" "400" "$r"

echo "-- role access"
login nurse nurse.johnson@clinicsys.com nurse123 >/dev/null
login doctor doctor.carter@clinicsys.com doctor123 >/dev/null
check "nurse is redirected away from the admin dashboard" "302" "$(code nurse admin_dashboard.php)"
check "doctor is redirected away from payments" "302" "$(code doctor payments.php)"
check "logged-out visitor is redirected from payments" "302" "$(curl -s -o /dev/null -w '%{http_code}' "$BASE/payments.php")"

echo "-- delete needs a POST with a token"
code admin "manage_users.php?action=delete&user_id=5" >/dev/null
code admin manage_users.php >/dev/null
grep -q "john.doe@example.com" "$TMP/body" && check "GET delete link does nothing" yes yes || check "GET delete link does nothing" yes no

echo "-- appointment flow"
t=$(token pat book_appointment.php)
curl -s -o /dev/null -c "$TMP/pat" -b "$TMP/pat" -X POST "$BASE/book_appointment.php" \
  --data-urlencode "doctor_id=2" --data-urlencode "appointment_date=$(date -d tomorrow +%F)" --data-urlencode "appointment_time=09:30" \
  --data-urlencode "reason_for_visit=smoke $unique" --data-urlencode "csrf_token=$t"
code doctor appointments.php >/dev/null
appt=$(grep -o 'name="appointment_id" value="[0-9]*"' "$TMP/body" | tail -1 | grep -o '[0-9]*')
[ -n "$appt" ] && check "doctor sees the booked appointment" yes yes || check "doctor sees the booked appointment" yes no
appt="${appt:-0}"
set_status pat "$appt" completed
code doctor appointments.php >/dev/null
grep -q "name=\"appointment_id\" value=\"$appt\"" "$TMP/body" && check "patient cannot mark it completed" yes yes || check "patient cannot mark it completed" yes no
set_status nurse "$appt" checked-in
set_status nurse "$appt" ready_for_doctor
set_status doctor "$appt" completed
code doctor appointments.php >/dev/null
grep -q "add_diagnosis.php?appointment_id=$appt" "$TMP/body" && check "check-in, ready, completed, then diagnosis link" yes yes || check "check-in, ready, completed, then diagnosis link" yes no

echo "-- records are kept"
t=$(token admin manage_users.php)
curl -s -c "$TMP/admin" -b "$TMP/admin" "$BASE/manage_users.php" | tr -d '\r\n' > "$TMP/admin.page"
uid=$(grep -o "$unique</td>.\{0,2000\}" "$TMP/admin.page" | grep -o 'name="user_id" value="[0-9]*"' | head -1 | grep -o '[0-9]*')
curl -s -o "$TMP/del.body" -c "$TMP/admin" -b "$TMP/admin" -X POST "$BASE/manage_users.php" \
  --data-urlencode "action=delete" --data-urlencode "user_id=${uid:-0}" --data-urlencode "csrf_token=$t"
grep -q "cannot be deleted" "$TMP/del.body" && grep -q "$unique" "$TMP/del.body" \
  && check "a patient with appointments cannot be deleted" yes yes || check "a patient with appointments cannot be deleted" yes no

echo; echo "passed=$pass failed=$fail"
[ "$fail" -eq 0 ]

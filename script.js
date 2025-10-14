function calculateAge(dobString) {
            var dob = new Date(dobString);
            var currentDate = new Date();
            var currentYear = currentDate.getFullYear();
            var aniversarioThisYear = new Date(currentYear, dob.getMonth(), dob.getDate());
            var age = currentYear - dob.getFullYear();

            if (aniversarioThisYear > currentDate) {
              age--;
            }

            return age;
          }

          document.getElementById("data").addEventListener("change", function () {
            var dobString = this.value;
            var age = calculateAge(dobString);
            document.getElementById("idade").textContent = age + " anos";
          });
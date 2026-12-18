<!DOCTYPE html>
<html>
<head>
    <script>
        function doClear() {
            document.RegsForm.fullname.value = "";
            document.RegsForm.email.value = "";
            document.RegsForm.phone.value = "";
            document.RegsForm.startdate.value = "";

            document.RegsForm.plan.selectedIndex = 0;

            document.RegsForm.workoutitme[0].checked = false;
            document.RegsForm.workoutitme[1].checked = false;
            document.RegsForm.workoutitme[2].checked = false;

            document.RegsForm.terms.checked = false;
            return;
        }
    

        function doSubmit() 
            document.getElementByIs("regsForm")
            form.addEventListener("submit", function(event)) {
                event.preventDefault();
                
            if (validateText() == false) {
                alert("required data missing on step 1");
                return;
            }

            if (validatePlan() == false) {
                alert("required data missing on step 2 membership type");
                return;
        }

        if (validateRadio() == false) {
                alert("Please select a start date");
                return;
        }

        document.RegsForm.submit();
    }

        function validateText () {
            var fullname = document.RegsForm.fullname.value;
            if (fullname.length == 0) return false;

            var email = document.RegsForm.email.value;
            if (email.length == 0) return false;
        }

        function validatePlan() {
            if (document.RegsForm.plan.value == "") return false;
            return true;
        }

        function validateRadio() {
            if (document.RegsForm.workoutitme[0].checked) return true;
            if (document.RegsForm.workoutitme[1].checked) return true;
            if (document.RegsForm.workoutitme[2].checked) return true;
            return false;
        }


    </script>
</head>
</html>

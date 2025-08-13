// Simple client-side form handler (doesn't actually submit)
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('membershipForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      document.getElementById('successMsg').textContent = "Thank you for joining the Model Social Club!";
      form.reset();
    });
  }
});
document.getElementById('accountForm').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('accountForm').classList.add('hidden');
  document.getElementById('result').classList.remove('hidden');
});
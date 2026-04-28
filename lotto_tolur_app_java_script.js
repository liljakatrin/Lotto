// Einfalt vef-app sem velur lottótölur
// Þú getur vistað þetta sem index.html og opnað í vafra

<!DOCTYPE html>
<html lang="is">
<head>
  <meta charset="UTF-8">
  <title>Lottó tölur</title>
  <style>
    body { font-family: Arial; text-align: center; margin-top: 50px; }
    button { padding: 10px 20px; font-size: 16px; }
    .numbers { margin-top: 20px; font-size: 24px; }
  </style>
</head>
<body>
  <h1>Lottó tölur</h1>
  <button onclick="generateNumbers()">Velja tölur</button>
  <div class="numbers" id="output"></div>

  <script>
    function generateNumbers() {
      const numbers = new Set();
      while (numbers.size < 5) {
        numbers.add(Math.floor(Math.random() * 40) + 1);
      }

      const sorted = Array.from(numbers).sort((a, b) => a - b);
      document.getElementById('output').innerText = sorted.join(', ');
    }
  </script>
</body>
</html>

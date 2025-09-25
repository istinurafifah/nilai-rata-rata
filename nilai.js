const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Masukkan nilai Matematika: ", (matematika) => {
  rl.question("Masukkan nilai Indonesia: ", (indonesia) => {
    rl.question("Masukkan nilai IPA: ", (ipa) => {
      let rataRata =
        (parseInt(matematika) + parseInt(indonesia) + parseInt(ipa)) / 3;

      console.log("Nilai rata-rata: " + rataRata);

      if (rataRata >= 80) {
        console.log("Lulus!");
      } else {
        console.log("Tidak Lulus!");
      }

      rl.close();
    });
  });
});

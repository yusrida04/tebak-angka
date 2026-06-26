const input_angka = document.getElementById("angka");
const tebak_btn = document.getElementById("tebak");
const feedback = document.getElementById("feedback");
const hasil = document.getElementById("hasil");
const reset_btn = document.getElementById("reset");
const nyawa = document.getElementById("nyawa");

let sisa_nyawa = parseInt(nyawa.getAttribute('data-love'));
let jawaban = Math.floor(Math.random() * 20) + 1;
console.log(jawaban);

tebak_btn.addEventListener("click",function(){
    const tebakan = input_angka.value;
    if(tebakan === jawaban){
        feedback.textContent = "Tebakan kamu Benar";
        hasil.textContent = "Anda Memenangkan Permainan";
        nyawa.setAttribute("data-love", sisa_nyawa);
        reset_btn.innerHTML = "<button type='button' id='mulai-lagi'>Main Lagi</button>";
        const mulai_lagi_btn = document.getElementById("mulai-lagi");
        mulai_lagi_btn.addEventListener("click",function(){
            location.reload();
        });
    }else if(tebakan < jawaban){
        feedback.textContent = "Tebakan Kamu Terlalu Rendah, Coba angka yang lebih besar.";
        sisa_nyawa -=1;
        nyawa.setAttribute("data-love", sisa_nyawa);
        input_angka.value = "";
    }else{
        feedback.textContent = "Tebakan Kamu Terlalu Tinggi, Coba angka yang lebih kecil.";
        sisa_nyawa -=1;
        nyawa.setAttribute("data-love", sisa_nyawa);
        input_angka.value = "";
    }
    if(sisa_nyawa === 0){
        hasil.textContent = "Anda Kalah";
        tebak_btn.disabled = true;
        feedback.textContent = "Kesempatan habis! Angka rahasia yang benar adalah : " + jawaban + "!";
        reset_btn.innerHTML = "<button type='button' id='mulai-lagi'>Main Lagi</button>";
        const mulai_lagi_btn = document.getElementById("mulai-lagi");
        mulai_lagi_btn.addEventListener("click",function(){
            location.reload();
        });
        nyawa.setAttribute("data-love", sisa_nyawa);
    }
});
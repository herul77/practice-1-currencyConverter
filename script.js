const formKonverter = document.getElementById('form-konverter');
const dariMatauang = document.getElementById('dari-matauang');
const menjadiMatauang = document.getElementById('menjadi-matauang');
const jumlahInput = document.getElementById('jumlah');
const hasilDiv = document.getElementById('hasil');

window.addEventListener('load', mengambilMatauang);

formKonverter.addEventListener('submit', konvertMatauang);

async function mengambilMatauang() {
    const response = await fetch('https://open.er-api.com/v6/latest/IDR');
    const data = await response.json();

    console.log(data);
    const pilihanMatauang = Object.keys(data.rates);

    pilihanMatauang.forEach(currency => {
        const option1 = document.createElement('option');
        option1.value = currency;
        option1.textContent = currency;
        dariMatauang.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = currency;
        option2.textContent = currency;
        menjadiMatauang.appendChild(option2);
    })

}

async function konvertMatauang(e) {
    e.preventDefault();

    const jumlah = parseFloat(jumlahInput.value);
    const valueDariMatauang = dariMatauang.value;
    const valueMenjadiMatauang = menjadiMatauang.value;

    if(jumlah < 0){
        alert('Tolong masukkan jumlah yang valid.');
        return;
    }
    const response = await fetch(`https://open.er-api.com/v6/latest/${valueDariMatauang}`);
    const data = await response.json();

    const rate = data.rates[valueMenjadiMatauang];
    const jumlahKonversi = (jumlah * rate).toFixed(2);

    hasilDiv.textContent = `${jumlah} ${valueDariMatauang} = 
    ${jumlahKonversi} ${valueMenjadiMatauang}`;
}
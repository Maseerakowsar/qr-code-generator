function generateQR(){

let text =
document.getElementById("text").value;

let qr =
document.getElementById("qrcode");

qr.innerHTML="";

new QRCode(qr,{
text:text,
width:200,
height:200
});

}
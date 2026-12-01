//alert("Hello from JS");
var user=[{
  "name":"John Doe",
  "gender":"Male",
  "image":"john.png",
},{
  "name":"Jane Doe",
  "gender":"Female",
  "image":"jane.png",
}];
var curInd=0;
function toggleUser(){
  var nam=document.getElementById("n");
  var gen=document.getElementById("g");
  var im=document.getElementById("i");
  curInd=(curInd+1)%user.length;
  nam.innerHTML=user[curInd].name;
  gen.innerHTML=user[curInd].gender;
  im.src=user[curInd].image;
  
}
function randomUser(){
  fetch("https://randomuser.me/api")
  .then(function(res){
    return res.json();
  })
  .then(function(data){
    var nam=document.getElementById("n");
    var gen=document.getElementById("g");
    var im=document.getElementById("i");
  
  nam.innerHTML=data.results[0].name.first +" "+data.results[0].name.last;
  gen.innerHTML=data.results[0].gender;
  im.src=data.results[0].picture.large;
  })
  .catch(function(err){
    console.log("Error is "+err);
  })


}
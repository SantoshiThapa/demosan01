var express= require("express");
var app=express();
var port=process.env.PORT || 6700;
app.use(express.json());
var user=[{
  "id":1,
  "name":"John Doe",
  "gender":"Male",
  "image":"john.png"
},{
  "id":2,
  "name":"Jane Doe",
  "gender":"Female",
  "image":"jane.png"
}]
var nextId=3;
function findIndex(id){
  for(var i=0;i<user.length;i++){
    if(user[i].id===id) return i;
  }
  return -1;
}

app.get("/api/users",function(req,res){
  return res.json(user);
})
app.get("/api/users/randomuser",function(req,res){
  if(user.length==0){
    return res.status(404).json({"message":"No users available"});
  }
  var randomUser=Math.floor(Math.random()* user.length);
    return res.status(200).json(user[randomUser]);
})
app.get("/api/users/:id",function(req,res){
  var id=Number(req.params.id);
  var index=findIndex(id);
  if(index==-1){
    return res.status(404).json({"message":"User Not Found"});
  }
    return res.status(200).json(user[index]);
})
app.post("/api/users",function(req,res){
  if(!req.body.name || !req.body.gender)
    return res.status(400).json({"message":"name and gender is mandatory"});
  var newUser={
    "id":nextId++,
    "name":req.body.name,
    "gender":req.body.gender,
    "image":req.body.image
  }
  user.push(newUser);
  return res.status(201).json(newUser);
})
app.patch("/api/users/:id",function(req,res){
  var id=Number(req.params.id);
  var index=findIndex(id);
  if(index==-1){
    return res.status(404).json({"message":"User Not Found"});
  }
  if(req.body.name)
  {user[index].name=req.body.name;}
  if(req.body.gender)
  {user[index].gender=req.body.gender;}
  if(req.body.image)
  {user[index].image=req.body.image;}
return res.status(201).json(user[index]);
})
app.delete("/api/users/:id",function(req,res){
  var id=Number(req.params.id);
  var index=findIndex(id);
  if(index==-1){
    return res.status(404).json({"message":"User Not Found"});
  }
  var deletedUser=user[index];
  user.splice(index,1);
  return res.json({"message":"Deleted user","Deleted_User":deletedUser});

})

app.use(express.static("frontend"));
app.listen(port, function(){
  console.log("app running on local host: http://localhost:"+port);
})
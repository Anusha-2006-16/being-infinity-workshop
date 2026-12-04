const express=require("express");
const app=express();
const port=process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("frontend"));

var users=[
    {
        "id":1,
        "name":"John Doe",
        "gender":"Male",
        "image":"male-icon-7928.png"
    },{  
        "id":2,
        "name":"Jane Doe",
        "gender":"Female",
        "image":"male-icon-7928.png"
    }
]
var nextId=3;

function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id===i){
            return i;
        }
    }
    return-1;
}

app.get("/api/users",function(req,res){
    return res.status(200).json(users);
})

app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index === -1){ 
        return res.status(404).json({
            "message":"User Not Found"
        });
    }
    return res.json(users[index]);
})

app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({
            "message":"Name and gender are mandatory to create a new user"
        });
    }
    var newUser={
        "id":nextId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    }
    users.push(newUser);
    return res.status(201).json({
        "message":"new user is created",
        "createdUser":newUser
    });

})

app.listen(port,function(){
    console.log("Server is running on http://localhost:"+port); 
}) 
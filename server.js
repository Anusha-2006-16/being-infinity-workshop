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

app.get("/api/users/randomuser",function(req,res){
    if(users.length===0){
        return res.status(404).json({
            "message":"No Users Found"
        })
    }
    var randomIndex=Math.floor(Math.random()*users.length);
    return res.json(users[randomIndex]);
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
function randomUser(){
    fetch("https://randomuser.me/api/").then(function(res){
        return res.json();
    }).then(function(data){
        var userImage=document.getElementById("user-image");
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
        userImage.src=data.results[0].picture.large;
        userName.innerHTML=data.results[0].name.first + " " + data.results[0].name.last;
        userGender.innerHTML=data.results[0].gender;
    }).catch(function(err){
        console.log(err);
    })
}
app.get("/api/users/randomuser",function(req,res){
    if(users.length===0){
        return res.status(404).json({
            "message":"No Users Found"
        })
    }
    var randomIndex=Math.floor(Math.random())
})

app.patch("/api/users/:id",function(req,res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({
            "message":"Name or gender must be entered to update"
        })
    }
    var id=Number(req.params.id);
    if(findIndex(id)==-1){
        return res.status(404).json({
            "message":"User Not Found"
        })
    }
    var index=findIndex(id);
    var user=users[index];

    user.name=(req.body.name !== "")?req.body.name:user.name;
    user.gender=(req.body.gender !== "") ? req.body.gender : user.gender;
    user.image=(req.body.image !== null)?req.body.image:user.image;
    return res.status(200).json({
        "message":"Updated User Successfully",
        "Updated User":user
    })
})
app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(findIndex(id)=== -1){
        return res.status(404).json({
            "message":"User Not Found"
        })
    }

    var user=users[id]; 
    users.splice(index,1);
    return res.status(200).json({
        "message":"User Deleted"
    })
})



app.listen(port,function(){
    console.log("Server is running on http://localhost:"+port); 
}) 
const jwt= require('jsonwebtoken')

const jwtAdminMiddleware = (req,res,next)=>{

    console.log('inside jwt middleware ');
    const token = req.headers['authorization'].split(" ")[1]
    console.log(token);
    
    try{
        const jwtResponse = jwt.verify(token,'secretKey')
        req.payload = jwtResponse.userMail
        console.log(jwtResponse);

        if(jwtResponse.userMail == 'admin@gmail.com'){
            next()
        }else{
            res.status(401).json('invalid user')
        }

    }catch(err){
      res.status(401).json('invalid token')
    }
    
    

}

module.exports =jwtAdminMiddleware
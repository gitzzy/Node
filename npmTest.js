const fig  = require('figlet')

fig('AryaVart' , (err,data) => {
    if(err){
        console.log('Error')
    }else{
        console.log(data)
    }
})
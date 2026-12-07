function main(num){
        return new Promise((resolve, reject)=>{
            if(num === 10){
                resolve("hurry");
            }

            reject("bad");
        })
}

main(160)
.then((data)=>{console.log(data)})
.catch((err)=>{ console.log(err)})
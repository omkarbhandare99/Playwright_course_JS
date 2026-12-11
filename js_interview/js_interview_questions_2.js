function fetchData(callback){
    // fetch data from server
    return new Promise((resolve) => {
        setTimeout(()=>{
        console.log('data fetched')
        const data='Sample Data'
        resolve(data)
        },2000)
    })
    
}

// fetchData().then(function(data){
//     console.log('Processing :',data)
// })
async function newfunc() {
    const data=await fetchData()
    console.log('Processing :',data)
}

newfunc()





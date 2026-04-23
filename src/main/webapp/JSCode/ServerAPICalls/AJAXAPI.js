var AJAXAPI =function(){
    this.sendRequest = function(obj){
        return new Promise((resolve,reject)=>{
            const xhr=new XMLHttpRequest();
                let requestURL=obj.URL;
                let method=obj.METHOD;
                let requestBody=obj.REQUESTBODY
                xhr.open(method,requestURL,true)
                if(obj.HEADERS){
                    for(let key in obj.HEADERS){
                        xhr.setRequestHeader(key,obj.HEADERS[key])
                    }
                }
                if(obj.RESPONSETYPE==="JSON"){
                    xhr.responseType="json"
                }
                xhr.onreadystatechange = function(){
                    if(xhr.readyState===4 && xhr.status===200){
                        resolve(xhr.response)
                    }
                }
                if(requestBody){
                    xhr.send(JSON.stringify(requestBody))
                }
                else{
                    xhr.send()
                }
           });
        }
}

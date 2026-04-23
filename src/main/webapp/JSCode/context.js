document.addEventListener('DOMContentLoaded',async ()=>{
    const response= await new AJAXAPI().sendRequest({
        URL:'http://localhost:9090/alert/v1/userdetails',
        METHOD:'GET'
    })
    JSONObj={}
    try{
        JSONObj=JSON.parse(response)
        let profilename=document.getElementById('profile-name')
        let profilerole=document.getElementById('profile-role')
        let activeCount=document.getElementById('activeCount')
        let warmingCount=document.getElementById('warningCount')
        let disableCount=document.getElementById('disableCount')

        profilename.textContent=JSONObj['username']
        profilerole.textContent=JSONObj['userRole']
        activeCount.textContent=JSONObj['activeAlerts']+' Active'
        warmingCount.textContent=JSONObj['warningAlerts']+' Warning'
        disableCount.textContent=JSONObj['disableAlerts']+' Disable'
    }
    catch(err){
        JSONObj={}
        console.log(err.msg)
    }
});
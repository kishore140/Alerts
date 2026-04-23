document.addEventListener('DOMContentLoaded',async ()=>{
    const alertDetails=await new AJAXAPI().sendRequest({
        URL:'http://localhost:9090/alert/v1/alertslist',
        METHOD:'GET'
    })
    AlertJsonObj={}
    try{
        AlertJsonObj=JSON.parse(alertDetails)
        let alertlist=document.querySelector('.alerts-list')
        let countOfAlerts=0
        for(let key in AlertJsonObj){
            resultJsonObj=AlertJsonObj[key]
            let maindiv=document.createElement('div')
            maindiv.className='alert-card'
            let innerdiv1=document.createElement('div')
            innerdiv1.className='alert-indicator active'
            let innerdiv2=document.createElement('div')
            innerdiv2.className='alert-info'
            //div inside innerdiv
            //start
            let alertname=document.createElement('div')
            alertname.className='alert-name'
            alertname.textContent=resultJsonObj['alertName']
            let alertmeta=document.createElement('div')
            alertmeta.className='alert-meta'
            let alertFreq=document.createElement('span')
            alertFreq.textContent=resultJsonObj['alertFreq']
            alertFreq.className='alert-meta-item'
            //end
            alertmeta.appendChild(alertFreq)
            innerdiv2.appendChild(alertname)
            innerdiv2.appendChild(alertmeta)
            let innerdiv3=document.createElement('div')
            innerdiv3.className='alert-actions'
            editButton=document.createElement('button')
            editButton.className='act-btn'
            editButton.id="editButton"
            editButton.textContent='Edit'
            delButton=document.createElement('button')
            delButton.className='act-btn'
            delButton.id='deleteButton'
            delButton.textContent='X'
            innerdiv3.appendChild(editButton)
            innerdiv3.appendChild(delButton)
            maindiv.appendChild(innerdiv1)
            maindiv.appendChild(innerdiv2)
            maindiv.appendChild(innerdiv3)
            alertlist.appendChild(maindiv)
            countOfAlerts=countOfAlerts+1
        }
        let alertBadge=document.getElementById('alertBadge')
        alertBadge.textContent=countOfAlerts
    }
    catch(err){
        AlertJsonObj={}
        console.log(err.message)
    }
})
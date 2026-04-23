

document.addEventListener('DOMContentLoaded',async ()=>{
    const alertDetails=await new AJAXAPI().sendRequest({
        URL:'http://localhost:9090/alert/v1/alertslist',
        METHOD:'GET'
    })
    AlertJsonObj={}
    try{
        AlertJsonObj=JSON.parse(alertDetails)
        let alertlist=document.querySelector('.plugin-list')
        for(let key in AlertJsonObj){
            resultJsonObj=AlertJsonObj[key]
            let maindiv=document.createElement('div')
            maindiv.className='plugin-card'
            let innerdiv1=document.createElement('div')
            innerdiv1.className='plugin-indicator active'
            let innerdiv2=document.createElement('div')
            innerdiv2.className='plugin-info'
            //div inside innerdiv
            //start
            let alertname=document.createElement('div')
            alertname.className='plugin-name'
            alertname.textContent=resultJsonObj['alertName']
            let alertmeta=document.createElement('div')
            alertmeta.className='plugin-meta'
            let alertFreq=document.createElement('span')
            alertFreq.textContent=resultJsonObj['alertFreq']
            alertFreq.className='plugin-meta-item'
            //end
            alertmeta.appendChild(alertFreq)
            innerdiv2.appendChild(alertname)
            innerdiv2.appendChild(alertmeta)
            let innerdiv3=document.createElement('div')
            innerdiv3.className='plugin-actions'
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
        }
    }
    catch(err){
        AlertJsonObj={}
        console.log(err.message)
    }
})
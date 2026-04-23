const createbox=document.getElementById('createbox')
const dialog=document.getElementById('boxcontent')
const container=document.getElementById('container')
createbox.addEventListener('click',()=>{
    dialog.showModal()
    let alertOrPliginname=document.getElementById('alertOrPliginname')
    let label=document.getElementById('label').name
    alertOrPliginname.textContent=label+" Name"
});

dialog.addEventListener('click',()=>{
    dialog.close()
});
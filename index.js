
let siteName = document.getElementById("siteName");
let siteUrl = document.getElementById("siteUrl");
let allsites = [];

if (localStorage.getItem('sites') !==null ){
    allsites = JSON.parse(localStorage.getItem('sites'));
    displayData()
    }

function addwebsite(){
    // if (allvalidation(siteName , 'msgName') && allvalidation(siteUrl , 'msgUrl')){
    // }else{
    //     alert("You must enter a name and Url for website")
    // }
    if (allvalidation(siteName , 'msgName' ) && allvalidation(siteUrl , 'msgUrl')){
        let website = {
            name: siteName.value,
            url: siteUrl.value
        };
        allsites.push(website);
        localStorage.setItem('sites', JSON.stringify(allsites));
        displayData();
        ClearForm();
    }else{
        alert('هل انت شايف اللى انت عامله ده صح بالله عليك ؟')
    }

}

function ClearForm(){
    siteName.value = "";
    siteUrl.value = "";

    siteName.classList.remove('is-valid');
    siteUrl.classList.remove('is-valid');
    

}


function displayData(){
    let cartona =""
    for (let i = 0; i < allsites.length; i++) {
     cartona +=`
         <tr>
          <td>${i}</td>
          <td>${allsites[i].name}</td>
          <td><button onclick="visitSite(${i})" type="button" class="btn btn-outline-success">vist</button></td>
          <td><button onclick=" deleteSite(${i})" type="button" class="btn btn-outline-danger">delete</button></td>
         </tr>
     `   
    }
document.getElementById('tableData').innerHTML =cartona;
}

function deleteSite(index){
allsites.splice(index,1);
displayData();
localStorage.setItem('sites', JSON.stringify(allsites));
}


function visitSite(index) {
window.open(allsites[index].url,"_blank")
}

// function allvalidation(element ,msgId){
//     var msg = document.getElementById(msgId);
//     var regex = {
//         siteName:/^[A-Z][a-z]{3,15}$/,
//         siteUrl: /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})(\/[^\s]*)?$/,

//     };
//     if(regex[element.id].test(element.value)== true){
//         element.classlist.add('is-valid');
//         element.classlist.remove('is-invalid');

//         return true;
//     } else {
//         element.classlist.remove('is-valid');
//         element.classlist.add('is-invalid');
//         msg.classList.remove('d-noone');        
        
//         return false
//     }
// }




// start validation llmara 4

function allvalidation(element , msgId){
    let msg = document.getElementById(msgId)
    let regex = {
        siteName: /^[A-Z][a-z]{3,15}$/ ,
        siteUrl: /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/
 
    }
    if(regex[element.id].test(element.value) == true){
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
         msg.classList.add('d-none');

        return true
    }else{
        element.classList.remove('is-valid');
        element.classList.add('is-invalid');
        msg.classList.remove('d-none');
        return false
    }

}


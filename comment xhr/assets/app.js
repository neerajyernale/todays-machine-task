const cl = console.log;
const nameControl = document.getElementById('name');
const emailControl = document.getElementById('email');
const bodyControl = document.getElementById('body');
const commentForm = document.getElementById('commentForm');
const cContainer = document.getElementById('cContainer');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');
const spinner = document.getElementById('spinner');

let cArr=[];

let baseURL="https://jsonplaceholder.typicode.com";

function fetchComments(){
    let xhr = new XMLHttpRequest();
    let posturl = `${baseURL}/comments`;
    xhr.open('GET',posturl);
    xhr.send();
    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            cArr = JSON.parse(xhr.response);
            createComments(cArr);
            // cl(cArr);

        }
    }
}
fetchComments();

function createComments(arr){
    let result = '';
    arr.forEach(ele=>{
        result+=`<div class="col-md-3 mt-5" id="${ele.id}">
        <div class="card h-100 ">
         <div class="card-header bg-light">
          <h1>${ele.name}</h1>
           <p>${ele.email}</p>
        </div>
        <div class="card-body">
          <p>${ele.body}</p>
        </div>
        <div class="card-footer d-flex justify-content-between">
           <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button>
           <button class="btn btn-danger btn-sm" onclick="onRemove(this)">Delete</button>
        </div>
       </div>
       </div>`
    });
     cContainer.innerHTML=result;
}

function onCreate(eve){
    eve.preventDefault()
    spinner.classList.remove('d-none');
        let newObj = {
            name:nameControl.value,
            email:emailControl.value,
            body:bodyControl.value,
        }
         let posturl = `${baseURL}/comments`;
        let xhr = new XMLHttpRequest();
        xhr.open('POST',posturl);
        xhr.send(JSON.stringify(newObj));

        xhr.onload = function (){
            if(xhr.status>=200 && xhr.status<=299){
                let response = JSON.parse(xhr.response);
                let  div = document.createElement('div');
                div.className="col-md-3 mt-5";
                div.id = newObj.id;
                div.innerHTML=` <div class="card h-100">
         <div class="card-header bg-light">
          <h1>${newObj.name}</h1>
           <p>${newObj.email}</p>
        </div>
        <div class="card-body">
          <p1>${newObj.body}</p1>
        </div>
        <div class="card-footer d-flex justify-content-between">
           <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button>
           <button class="btn btn-danger btn-sm" onclick="onRemove(this)">Delete</button>
        </div>
       </div>`
       cContainer.prepend(div);
       Swal.fire({
                title: "Added!",
                text: "User has been added.",
                icon: "success"
            });
            spinner.classList.add('d-none');
           commentForm.reset();
            }
        }

    }
commentForm.addEventListener('submit',onCreate);

function onRemove(ele){
    spinner.classList.remove('d-none');
    let removeId = ele.closest('.col-md-3').id;
    let xhr = new XMLHttpRequest();
    let removeUrl = `${baseURL}/comments/${removeId}`
    xhr.open('DELETE',removeUrl);
    xhr.send();

    xhr.onload = function (){
         spinner.classList.remove('d-none');
        if(xhr.status>=200 && xhr.status<=299){
            let response = JSON.parse(xhr.response)
            ele.closest('.col-md-3').remove();
            Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
            }).then((result) => { 
            if (result.isConfirmed) Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success"
            
            });
            });
            spinner.classList.add('d-none');
        
        }
    }

}

function onEdit(ele){
    spinner.classList.remove('d-none');
    let editId = ele.closest('.col-md-3').id;
    localStorage.setItem('editId',editId);
    let editUrl =  `${baseURL}/comments/${editId}`;

    let xhr = new XMLHttpRequest();
    xhr.open('GET',editUrl);
    xhr.send();

    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            let editObj = JSON.parse(xhr.response);
            nameControl.value=editObj.name;
            emailControl.value=editObj.email;
            bodyControl.value=editObj.body;

            addBtn.classList.add('d-none');
            updateBtn.classList.remove('d-none');
             spinner.classList.add('d-none');
        }
    }
}

function onupdate(){
    spinner.classList.remove('d-none');
    let updateId = localStorage.getItem('editId');
    let updateObj = {
        name: nameControl.value,
        email: emailControl.value,
        body: bodyControl.value
    };

    let updateUrl = `${baseURL}/comments/${updateId}`;
    let xhr = new XMLHttpRequest();
    xhr.open('PATCH', updateUrl);
    xhr.setRequestHeader("Content-Type","application/json");
    xhr.send(JSON.stringify(updateObj));

    xhr.onload = function (){
        if(xhr.status >= 200 && xhr.status <= 299){
            let div  = document.getElementById(updateId);
            let h1 = div.querySelector('.card-header h1');
            let p = div.querySelector('.card-header p');
            let bodyP = div.querySelector('.card-body p');

            h1.innerText = updateObj.name;
            p.innerText = updateObj.email;
            bodyP.innerText = updateObj.body;
            
            spinner.classList.add('d-none');
            addBtn.classList.remove('d-none');
            updateBtn.classList.add('d-none');
            Swal.fire({
                title: "Updated!",
                text: "User has been updated.",
                icon: "success"
            });
            commentForm.reset();
            localStorage.removeItem('editId');
            

        }
    };
}
updateBtn.addEventListener('click',onupdate)

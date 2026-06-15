const cl = console.log;
const titleControl = document.getElementById('title');
const bodyControl = document.getElementById('body');
const form = document.getElementById('postForm');
const userId = document.getElementById('userId');
const postContainer = document.getElementById('postContainer');
const addBtn = document.getElementById("addBtn");
const  updateBtn = document.getElementById('updateBtn');
const spinner = document.getElementById('spinner');


let postArr = [];

let baseURL = 'https://jsonplaceholder.typicode.com';

function fetchPost(){
    let xhr = new XMLHttpRequest();
    let postUrl = `${baseURL}/posts`;
    xhr.open('GET',postUrl);
    xhr.send(null)

    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            postArr = JSON.parse(xhr.response);
            // cl(postArr);
            createPost(postArr);
            // cl(postArr);
        }else{
            cl("something went wrong")
        }
    };
    xhr.onerror = function (){
        cl('network erroe')
    }
}
fetchPost();


function createPost(arr){
    let result='';
    arr.forEach((post)=>{
        result+=`
        <div class="col-md-4 mt-3" id="${post.id}">
        <div class="card h-100" >
        <div class="card-header">
        <h2>${post.title}</h2>
        </div>
        <div class="card-body">
        <P>${post.body}</P>
        <p><strong>${post.userId}</strong></p>
        
        </div>
        <div class="card-footer d-flex align-items-center justify-content-between">
        <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="onRemove(this)">Delete</button>
         </div>
        </div>
        </div>`
        
        postContainer.innerHTML=result;
    })
    
}


function onCreate(eve){
    eve.preventDefault();
    spinner.classList.remove('d-none');

    let newObj = {
        title:titleControl.value,
        body:bodyControl.value,
        userId:userId.value

    }
    let xhr = new XMLHttpRequest();
    let postUrl = `${baseURL}/posts`;
    xhr.open('POST',postUrl);
    xhr.send(JSON.stringify(newObj));
    xhr.onload = function(){
        if(xhr.status>=200 && xhr.status<=299){
            let response = JSON.parse(xhr.response);
            let div = document.createElement('div');
            div.className="col-md-4 mt-3";
            div.innerHTML=`<div class="card h-100" >
        <div class="card-header">
        <h2>${newObj.title}</h2>
        </div>
        <div class="card-body">
        <P>${newObj.body}</P>
        <p><strong>${newObj.userId}</strong></p>
        
        </div>
        <div class="card-footer d-flex align-items-center justify-content-between">
        <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="onRemove(this)">Delete</button>
         </div>
        </div>`
        postContainer.prepend(div);
        Swal.fire({
        title: "Added!",
        text: "New post has been added.",
        icon: "success"
  });
    spinner.classList.add('d-none');

        form.reset();
    }
       
        }
         
}
form.addEventListener('submit',onCreate);


function onRemove(ele){
    spinner.classList.remove('d-none');

    let removeID = ele.closest('.col-md-4').id;
    let removeUrl = `${baseURL}/posts/${removeID}`;
    let xhr = new XMLHttpRequest();
    xhr.open('DELETE',removeUrl);
    xhr.send();

    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            let response = JSON.parse(xhr.response);
            ele.closest('.col-md-4').remove();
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

function onEdit(eve){
    spinner.classList.remove('d-none');

    let editId = eve.closest('.col-md-4').id;
    localStorage.setItem('editId',editId);
    
    let xhr = new XMLHttpRequest();
    let editUrl =`${baseURL}/posts/${editId}`;
    xhr.open('GET',editUrl);
    xhr.send();
    xhr.onload = function (){
        if(this.status>=200 && xhr.status<=299){
            let editObj = JSON.parse(xhr.response);
            titleControl.value = editObj.title;
            bodyControl.value = editObj.body;
            userId.value = editObj.userId;
            
            addBtn.classList.add('d-none');
            updateBtn.classList.remove('d-none');
            spinner.classList.add('d-none');


        }
    }

}

function onUpdate(){
    spinner.classList.remove('d-none');

    let updateId = localStorage.getItem('editId');
    let updateObj = {
        title: titleControl.value,
        body: bodyControl.value,
        userId: userId.value
    };

    let updateUrl = `${baseURL}/posts/${updateId}`;
    let xhr = new XMLHttpRequest();
    xhr.open("PATCH", updateUrl);
    xhr.setRequestHeader("Content-Type", "application/json"); 
    xhr.send(JSON.stringify(updateObj));

    xhr.onload = function (){
        if(xhr.status >= 200 && xhr.status <= 299){
            let div = document.getElementById(updateId);
            let h2 = div.querySelector('.card-header h2');
            let P = div.querySelector('.card-body p'); 
            let puserId = div.querySelector('.card-body p strong'); 

            h2.innerText = updateObj.title;
            P.innerText = updateObj.body;
            puserId.innerText = updateObj.userId;
            
            spinner.classList.add('d-none');
            addBtn.classList.remove('d-none');
            updateBtn.classList.add('d-none');
            Swal.fire({
                title: "Updated!",
                text: "Your post has been updated.",
                icon: "success"
            });
            form.reset();
            localStorage.removeItem('editId');
        }
    };
}

updateBtn.addEventListener('click',onUpdate);
let listen=[
    {id:1 ,name:"nấu ăn",status:true},
    {id:2 ,name:"giặt quần áo",status:false},
    {id:3 ,name:"rửa bát",status:false},
    {id:4 ,name:"quét nhà",status:false}
];
let renderTask=(listTodo)=>{
    let list=document.getElementById("listTask");
    let html="";
    for(let i=0;i<listTodo.length;i++){
        html+=` <li>
                <div class="task">
                    <input type="checkbox"
                    <span class="task-name">${listTodo[i].name}</span>
                    <div>
                        <button class="btr">Sửa</button>
                        <button class="str" onclick="deleteTask(${listTodo[i].id})">xoá</button>
                    </div>
                </div>
            </li>`
    }
    list.innerHTML=html;
};

renderTask(listTodo);
let deleteTask=(id)=>{
    listTodo=listTodo.filter(task=>task.id!==id);
renderTask(listTodo);
};

renderTask(listTodo);
let newID =(products)=>{
    let max=products[0].id;
    products.forEach((prod)=>{
        if(prod.id>max){
            max=prod.id;
        }
    });
    return max+1;
};
let addListTodo=(e)=>{
    e.preventDefault();
    let input =document.getElementById(`input-task`);
    let newProduct={
        id:newID(listTodo),
        name:input.value,
        status:false,
    };
    listTodo.unshift(newProduct);
    renderTask(listTodo);
}


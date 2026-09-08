const cl = console.log;

const projectForm = document.getElementById('projectForm')
const stepName = document.getElementById('stepName')
const stepList = document.getElementById('stepList')
const addStep = document.getElementById('addSteps')
const updateStep = document.getElementById('updateSteps')


const projectChecklist = [
  { stepId: "ST001", stepName: "Create HTML" },
  { stepId: "ST002", stepName: "Add CSS" },
  { stepId: "ST003", stepName: "Write JavaScript" },
  { stepId: "ST004", stepName: "Test application" },
  { stepId: "ST005", stepName: "Deploy project" }
];

//  localStorage.setItem('projectArr', JSON.stringify(projectChecklist))

let getData = localStorage.getItem('projectArr')

let projectArr;

if(getData){
    projectArr = JSON.parse(getData)
}else{
    projectArr = projectChecklist
    localStorage.setItem('projectArr', JSON.stringify(projectArr))
}

function showDataInLC(){
    localStorage.setItem('projectArr', JSON.stringify(projectArr))
}

// cl(projectArr)

function onCreateStep(arr){
    let res = '';

    arr.forEach(ele => {
        res += `<li class="list-group-item d-flex justify-content-between align-items-center" id="${ele.stepId}">
                        <strong>${ele.stepName}</strong>

                        <div>
                            <button onclick="onEdit(this)" class="btn btn-success btn-sm mr-2">Edit</button>
                            <button onclick="onRemove(this)" class="btn btn-danger btn-sm">Remove</button>
                        </div>
                    </li> `
    });

    stepList.innerHTML = res;
}

onCreateStep(projectArr)

function onSubmitHandler(eve){
    eve.preventDefault();

    let newStep = {
        stepName : stepName.value,
        stepId : Date.now().toString()
    }

    projectArr.push(newStep)
    projectForm.reset();
    showDataInLC()

    let newLi = document.createElement('li')
    newLi.className = 'list-group-item d-flex justify-content-between align-items-center'
    newLi.id = newStep.stepId
    newLi.innerHTML = `<strong>${newStep.stepName}</strong>

                        <div>
                            <button onclick="onEdit(this)"  class="btn btn-success btn-sm mr-2">Edit</button>
                            <button onclick="onRemove(this)"  class="btn btn-danger btn-sm">Remove</button>
                        </div>`
    stepList.append(newLi)
}

function onEdit(ele){
    let editId = ele.closest('li').id;
    // cl(editId)

    // updateStep.setAttribute('editId', editId)
    localStorage.setItem('editId', editId)

    let editObj = projectArr.find(e => e.stepId === editId)
    // cl(editObj)

    stepName.value = editObj.stepName

    addStep.classList.add('d-none')
    updateStep.classList.remove('d-none')
}

function onUpdateHandler(){
    let updateId = localStorage.getItem('editId')
    // cl(updateId)
    localStorage.removeItem('editId')

    let updateObj = {
        stepName : stepName.value,
        stepId : updateId
    }
    projectForm.reset();

    let getInd = projectArr.findIndex(e => e.stepId === updateId)
    projectArr[getInd] = updateObj
    showDataInLC()

    document.getElementById(updateId).querySelector('strong').innerText = updateObj.stepName

    addStep.classList.remove('d-none')
    updateStep.classList.add('d-none')
}

function onRemove(ele){
    let removeId = ele.closest('li').id;
    // cl(removeId)

    let getConfirm = confirm(`are you sure you want toremove this step with id ${removeId}`)

    if(getConfirm){
        let getInd = projectArr.findIndex(e => e.stepId === removeId)

        projectArr.splice(getInd, 1)

        showDataInLC()

        ele.closest('li').remove()
    }
}

projectForm.addEventListener('submit', onSubmitHandler)
updateStep.addEventListener('click', onUpdateHandler)
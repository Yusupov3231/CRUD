let inputs = document.querySelectorAll('input')
let addBtn = document.querySelector('.add')
let tbody = document.querySelector('tbody')
let data = JSON.parse(localStorage.getItem('data')) || []
let dataObj = {}
let firstname = ''
let lastname = ''
let phone = ''
let isEditing = false
let editIndex = null

inputs[0].addEventListener('input', (e) => {
    firstname = e.target.value
})
inputs[1].addEventListener('input', (e) => {
    lastname = e.target.value
})
inputs[2].addEventListener('input', (e) => {
    phone = e.target.value
})

function renderTable() {
    tbody.innerHTML = ''
    data.map((item, index) => {
        tbody.innerHTML += `
            <tr>
                <th scope="row">${index + 1}</th>
                <td>${item.firstname}</td>
                <td>${item.lastname}</td>
                <td>${item.phone}</td>
                <td>
                    <button type="button" class="btn btn-danger delete" data-index="${index}">Delete</button>
                    <button type="button" class="btn btn-warning edit"  data-index="${index}">Edit</button>
                </td>
            </tr>
        `
    })
    // Delete
    let deletebtn = document.querySelectorAll('.delete')
    deletebtn.forEach(btn => {
        btn.addEventListener('click', (e) => {
            let i = e.target.getAttribute('data-index')
            data.splice(i, 1)
            localStorage.setItem('data', JSON.stringify(data))
            renderTable()
        })
    })

    // edit
    let editbtn = document.querySelectorAll('.edit')
    editbtn.forEach(btn => {
        btn.addEventListener('click', (e) => {
            editIndex = e.target.getAttribute('data-index')
            let item = data[editIndex]

            inputs[0].value = item.firstname
            inputs[1].value = item.lastname
            inputs[2].value = item.phone

            firstname = item.firstname
            lastname = item.lastname
            phone = item.phone

            isEditing = true
            addBtn.textContent = 'Update'

        })
    })

}
renderTable()

function yigish() {
    if (!firstname.trim() || !lastname.trim() || !phone.trim()) {
        alert("Iltimos, barcha maydonlarni to‘ldiring!");
        return;
    }
    if (isEditing) {
        data[editIndex] = {
            firstname: firstname,
            lastname: lastname,
            phone: phone
        }
        isEditing = false
        editIndex = null
        addBtn.textContent = 'Add'

    } else {
        dataObj = {
            firstname: firstname,
            lastname: lastname,
            phone: phone
        }
        data.push(dataObj)
    }
    localStorage.setItem('data', JSON.stringify(data))

    inputs.forEach(input => input.value = '')
    firstname = ''
    lastname = ''
    phone = ''
    renderTable()
}

addBtn.addEventListener('click', yigish)

// enter tugmasi bosilganda yigish funksiyasini ishlatish
document.addEventListener('keydown', (e) => {
    if (e.key == "Enter") {
        e.preventDefault()
        yigish()
    }
})
document.addEventListener('DOMContentLoaded', function () {
    console.log('hello vite');
    let btn = document.querySelector('.btn')
    btn.addEventListener('click', function (e) {
        addtext()
    })

    function addtext(){
        btn.insertAdjacentHTML('beforeend',`
            <p>hello btn</p>
            `)
    }
})
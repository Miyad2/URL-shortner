const urlInput = document.querySelector('#urlInput');
// let shortUrl = document.querySelector('.short-url');
const button = document.querySelector('button');
let pshorturl= document.querySelector('.short-url')
const copyBtn = document.querySelector(".copy-icon")

 button.addEventListener ('click' , () => {
    copyBtn.style.display="block"
shortUrl()
 } );


async function shortUrl() {
    const urlInputValue = urlInput.value;

    const response = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(urlInputValue)}`)

    if(response.ok)
    {
        const data = await response.text();
        
        pshorturl.innerHTML=data
        // document.querySelector('.short-url').innerHTML=data
    }
    
}

copyBtn.addEventListener("click", ()=>{
    const urlText = pshorturl.innerText
    navigator.clipboard.writeText(urlText)
    pshorturl.style.background="blue"
})


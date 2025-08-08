// เลือก element จาก DOM
const input = document.querySelector("#inputs")
const inputTyp = document.querySelector("#inp")
const hint = document.querySelector(".hint span")
const remain = document.querySelector(".remain span")
const wrong = document.querySelector(".wrong span")
const btnReset = document.querySelector("#btnreset")

// กำหนดตัวแปร
let word = ""
let canGuess = 0
let correctWord = []
let inCorrectWord = []

// ฟังก์ชันสุ่มคำ
function randomWord() {
    // เคลียร์ข้อมูลคำที่ถูกและคำที่ผิด
    correctWord = []
    inCorrectWord = []

    // เลือกคำและคำใบ้แบบสุ่ม
    const randObj = wordList[Math.floor(Math.random() * wordList.length)]
    word = randObj.word
    canGuess = randObj.guess

    // แสดงคำใบ้และจำนวนครั้งที่สามารถทายได้
    hint.innerHTML = randObj.hint
    remain.innerHTML = canGuess

    // สร้าง input สำหรับแสดงตำแหน่งของตัวอักษร
    let html = ""
    for (let i = 0; i < word.length; i++) {
        html += `<input type="text" disabled />`
}

    input.innerHTML = html
    wrong.innerHTML = inCorrectWord

    console.log(word)
}

// เรียกใช้ฟังก์ชันสุ่มคำเมื่อโหลดหน้าเว็บ
randomWord()

// เมื่อผู้ใช้พิมพ์
inputTyp.addEventListener("input", playGame)

// ให้ inputTyping เป็นจุดศูนย์ของการโฟกัสเมื่อกดปุ่ม
document.addEventListener("keydown", ()=>inputTyp.focus())

// เมื่อผู้ใช้คลิกที่ปุ่ม Reset
btnReset.addEventListener("click", randomWord)

// ฟังก์ชันเล่นเกม
function playGame(e) {
    key = e.target.value

    // ตรวจสอบว่าผู้ใช้พิมพ์ตัวอักษรภาษาไทยหรือไม่
    if (key.match(/^[ก-๙]+$/)) {
        // ตรวจสอบว่าตัวอักษรที่ผู้ใช้พิมพ์อยู่ในคำหรือไม่
        if (word.includes(key)) {
            // ตรวจสอบว่าตัวอักษรที่ถูกพิมพ์นั้นเคยถูกเลือกไว้แล้วหรือไม่
            if (!correctWord.includes(key)) {
                for (let i = 0; i < word.length; i++) {
                    if (word[i] === key) {
                        input.querySelectorAll("input")[i].value = key
                        correctWord.push(key)

                    }
                }
            }
        } else {
            if (!inCorrectWord.includes(key)) {
                inCorrectWord.push(key)
                canGuess --
            }
        }
    }

    // เคลียร์ค่า input หลังจากใส่ข้อมูลเสร็จ
    inputTyp.value = ""
    remain.innerHTML = canGuess
    wrong.innerHTML = inCorrectWord

    // ตรวจสอบว่าผู้ใช้ตอบถูกหรือไม่หรือใช้เครื่องมือที่มีอยู่เหมือนตรวจสอบตำแหน่งตัวอักษรที่ถูกต้องหรือไม่
    setTimeout(() => {
        if (correctWord.length === word.length) {
            alert("ถูกต้อง")
            randomWord()
        } else {
            if (canGuess == 0) {
                alert("คุณตอบไม่ถูกต้อง")
                for (let i = 0; i < word.length; i++) {
                    input.querySelectorAll("input")[i].value = word[i]
                }
            }
        }
    })
}
        
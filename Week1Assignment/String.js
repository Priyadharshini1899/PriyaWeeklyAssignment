let string = "mom"
function reverseString(){
    let variable = (string.split(""))
    let character = ""

    for(let i=string.length - 1;i>=0;i--)
    {
        character = character+string[i]
    }
    console.log(character)
}
function isPalindrome()
{
    let palindrome = "hellooworld"
    let split = (palindrome.split(""))
    let sequence = ""

    for(let i=split.length - 1;i>=0;i--)
    {
        sequence = sequence+split[i]
    }
    if(palindrome==sequence)
    {
        console.log("String is palindrom")
    }
    else
        {
        console.log("String is not palindrom")
    }
}
reverseString()
isPalindrome()

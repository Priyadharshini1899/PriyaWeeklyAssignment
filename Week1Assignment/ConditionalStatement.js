let browser ="chrome"
test ="Regression"
function launchBrowser()
{
    if (browser=="chrome")
    {
        console.log("The browser is launched")
    }
    else
    {
        console.log("Invalid Browser")
    }
}
function runTests()
{
switch (test)
{
    case "Regression":
        console.log("Regression Testing")
        break
    case "Smoke":
        console.log("Smoke Test")
        break
    case "Sanity":
        console.log("Sanity Test")
        break
    default :
         console.log("Invalid Data")
         break
}
}
launchBrowser()
runTests()

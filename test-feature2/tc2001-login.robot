*** Settings ***
Library    SeleniumLibrary
Resource   ../resources/variables.robot
Resource  ../resources/keywords.robot

*** Test Cases ***
Successful Login
    Successful with Login

*** Test Cases ***
Successful Login Validate
    Successful with Login Validate

    Wait Until Element Is Visible    id=top_message    10s
    Element Text Should Be    id=top_message    Invalid Password!
    Capture Page Screenshot    filename=ts2-wrong-password.png

    [Teardown]    Close Browser
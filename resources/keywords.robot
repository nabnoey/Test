*** Keywords ***
Successful Login
    Open Browser    ${LOGIN_URL}    chrome
    Input Text      id=username    ${VALID_USER}
    Input Text      id=password    ${VALID_PASS}
    Click Element   id=log-in
    [Teardown]    Close Browser

*** Keywords ***
Login Successfully 
    Open Browser    ${LOGIN_URL}    chrome
    Input Text      id=username    ${VALID_USER}
    Input Text      id=password    ${VALID_PASS}
    Click Element   id=log-in

*** Keywords ***
Successful with Login
    Open Browser    ${LOGIN_URL}   ${BROWSER}
    Input Text      id=username    ${INVALID_USER}
    Input Text      id=password    ${INVALID_PASS}
    Click Element   id=log-in
    [Teardown]    Close Browser

*** Keywords ***
Successful with Login Validate
    Open Browser    ${LOGIN_URL}    ${BROWSER}
    Input Text      id=username    ${VALID_USER}
    Input Text      id=password    ${INVALID_PASS}
    Click Element   id=log-in
Calculate
    [Arguments]    ${type}    ${amount}    ${rate}

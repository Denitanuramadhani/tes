const API_BASE = "http://117.53.44.59:8000";

function authHeaders() {
    return {
        "Authorization": "Bearer " + localStorage.getItem("access_token"),
        "Content-Type": "application/json"
    };
}

function apiGET(path) {
    return fetch(API_BASE + path, { headers: authHeaders() })
        .then(r => r.json());
}

function apiPOST(path, body) {
    return fetch(API_BASE + path, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(body)
    }).then(r => r.json());
}

function apiDELETE(path) {
    return fetch(API_BASE + path, {
        method: "DELETE",
        headers: authHeaders()
    }).then(r => r.json());
}
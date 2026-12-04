
const promise1 = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = false;

        if (error) {
            reject("Error is happening");
        } else {
            resolve("Data found");
        }
    }, 5000);
});

promise1
    .then((data) => {
        console.log("data:", data);
    })
    .catch((error) => {
        console.log("error:", error);
    });

fetch("https://api.github.com/users/kanishka373")
    .then((res) => {
        return res.json();
    })
    .then((data) => {
        const img = document.createElement("img");
        img.src = data.avatar_url;
        document.body.append(img);
    });

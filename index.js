// PASTE YOUR FIREBASE CONFIG HERE
const firebaseConfig = {
  apiKey: "AIzaSyDT48_6tsPdwWR8Q5MAtUJ9EQ74R4sPUiY",
  authDomain: "movieclipsug-115bb.firebaseapp.com",
  projectId: "movieclipsug-115bb",
  appId: "1:26130389307:web:dd8fd31368e9620a997f1e"
};

const $ = id => document.getElementById(id);
let auth = null, user = null, login = false;

if (window.firebase && firebaseConfig.apiKey !== "YOUR_API_KEY") {
  firebase.initializeApp(firebaseConfig);
  auth = firebase.auth();
  auth.onAuthStateChanged(u => {
    user = u;
    $("account").textContent = u ? "Log out" : "Sign up";
  });
}

function setMode(isLogin) {
  login = isLogin;
  $("heading").textContent = login ? "Log in to watch" : "Sign up to watch";
  $("go").textContent = login ? "Log in" : "Sign up";
  $("swap").textContent = login ? "Create a new account" : "I already have an account";
  $("name").hidden = login;
  $("msg").textContent = "";
}

$("account").onclick = () => user ? auth.signOut() : $("box").showModal();
$("swap").onclick = () => setMode(!login);
$("close").onclick = () => $("box").close();

$("form").onsubmit = async e => {
  e.preventDefault();
  if (!auth) { $("msg").textContent = "Sign-up is not set up yet. Add your Firebase config."; return; }
  try {
    if (login) {
      await auth.signInWithEmailAndPassword($("email").value, $("pass").value);
    } else {
      const res = await auth.createUserWithEmailAndPassword($("email").value, $("pass").value);
      await res.user.updateProfile({ displayName: $("name").value });
    }
    $("box").close();
  } catch (err) {
    $("msg").textContent = err.message;
  }
};

document.querySelectorAll(".watch").forEach(btn => btn.onclick = () => {
  if (!user) return $("box").showModal();
  if (btn.dataset.video) location.href = btn.dataset.video;
  else alert("No video added yet.");
});

//Search 

function go(){
  let typed = document.getElementById('mysearch').value.toLowerCase();
  
  let movies = document.querySelectorAll('.poster');
  
  movies.forEach(function(onemovie){
    let name = onemovie.getAttribute('data-name').toLower;
    
    if(name.includes(typed)){
      onemovie.style.display='block';
    }
    
    else{
      onemovie.style.display='none';
    }
  });
};

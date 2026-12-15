      document.getElementById('libForm').addEventListener('submit', function(e){
        e.preventDefault();
        var f = e.target;
        fetch('/', {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(new FormData(f)).toString()})
          .then(function(r){ if(!r.ok) throw 0; f.style.display='none'; document.getElementById('libLinks').style.display='block'; })
          .catch(function(){ document.getElementById('libError').style.display='block'; });
      });

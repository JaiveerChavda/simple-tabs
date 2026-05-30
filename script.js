document.addEventListener('DOMContentLoaded',function(e){
   const tabButtons = document.querySelectorAll('.tab-btn');
    const contentDivElements = document.querySelectorAll('.tab-content');


    document.addEventListener('click',function(e){
        if(! e.target.classList.contains('tab-btn')){
            return;
        }
        
        const tabBtn = e.target;
        let tab = e.target.dataset.tab;

        // remove active from all tab buttons
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabBtn.classList.add('active');

        // remove active from all content tab divs
        contentDivElements.forEach(content => content.classList.remove('active'));

        contentDivElements.forEach(content => {
            document.getElementById(`content_${tab}`).classList.add('active');
        });
    })
});

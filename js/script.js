$(function(){
  var $btn = $('#openModalBtn');
  var originalClass = $btn.attr('class');

  $('#exampleModal')
    .on('show.bs.modal', function(){
      console.log('Modal: show (empieza a abrirse)');
      $btn.prop('disabled', true).removeClass().addClass('btn btn-yellow');
    })
    .on('shown.bs.modal', function(){
      console.log('Modal: shown (terminó de abrirse)');
    })
    .on('hide.bs.modal', function(){
      console.log('Modal: hide (empieza a ocultarse)');
    })
    .on('hidden.bs.modal', function(){
      console.log('Modal: hidden (terminó de ocultarse)');
      $btn.prop('disabled', false).attr('class', originalClass);
    });
});
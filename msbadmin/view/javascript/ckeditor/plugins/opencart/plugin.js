CKEDITOR.plugins.add('opencart', {
	init: function(editor) {
		editor.addCommand('OpenCart', {
			exec: function(editor) {
				$('#modal-image').remove();

				$.ajax({
					url: 'index.php?route=common/filemanager&user_token=' + getURLVar('user_token') + '&ckeditor=' + editor.name,
					dataType: 'html',
					success: function(html) {
						// If the user has no access to common/filemanager, OpenCart returns the
						// "Permission Denied" page instead of the modal, so nothing would open.
						if (html.indexOf('modal-image') === -1) {
							alert('The image manager could not be opened. Your admin user group probably needs Access permission for "common/filemanager" (System > Users > User Groups). If you were logged out, please log in again.');

							return;
						}

						$('body').append(html);

						$('#modal-image').modal('show');
					},
					error: function(xhr, ajaxOptions, thrownError) {
						alert('The image manager could not be opened: ' + thrownError + ' (' + xhr.status + ')');
					}
				});
			}
		});

		editor.ui.addButton('OpenCart', {
			label: 'OpenCart',
			command: 'OpenCart',
			icon: this.path + 'images/icon.png'
		});
	}
});

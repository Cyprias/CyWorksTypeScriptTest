function print(message: string) {
	var chunks = Array.prototype.slice.call(arguments);
	Host.Actions.AddChatText('<' + Script.Name + '> ' + chunks.join(", "), 12);
};

function readFile(path: string): string {
	var stream = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
	var reader = new StreamReader(stream);
	var text = reader.ReadToEnd();
	stream.Close();
	stream.Dispose();
	return text;
};

function showUI() {
	var contents = readFile(__dirname + "\\views\\view.xml");
	
	var view = Script.ShowControls(contents);
	view.Visible = true;
	
	var btnHello = HostFunctions.cast(HudButton, view.Controls.Item.get("btnHello"));
	var connection = btnHello.Hit.connect(function (sender) {
		print("Hello!");
	});
};

function main() {
	print("Hello World loaded.");
	
	showUI();
};

main();
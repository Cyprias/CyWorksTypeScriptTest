declare const __dirname: string;

declare const Host: {
  Actions: {
    AddChatText(text: string, color: number): void;
  };
  
};

declare const View: {
  Visible: boolean;
  Controls: {
    Item: {
      get(name: String): void;
    }
  }
}

declare interface Control {
  Hit: {
    connect(func: (sender: object) => void): void;
  }
}

declare const Script: {
  Name: string;
  ShowControls(schema: string): View;
};



declare const FileMode: {
  CreateNew: int;
  Create: int;
  Open: int;
  OpenOrCreate: int;
  Tuncate: int;
  APpend: int;
};

declare const FileAccess: {
  Read: int;
  Write: int;
  ReadWrite: int;
};

declare const FileShare: {
  None: int;
  Read: int;
  Write: int;
  ReadWrite: int;
  Delete: int;
  Inheritable: int;
};

declare class FileStream {
  constructor(path: string, mode: FileMode, access: FileAccess, share: FileShare);
  Close(): void;
  Dispose(): void;
}


declare class StreamReader {
  constructor(stream: FileStream);
  ReadToEnd(): string;
}

declare const HostFunctions: {
  cast(arg1: any, arg2: any): Control;
}

declare const HudButton: object;
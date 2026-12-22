import { asciiToBytes, registerStandardProprietarySetData } from "../../command_core.js";
registerStandardProprietarySetData("setDisplayString", 53 /* defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_DISPLAYSTRING */, (params) => {
    //a set command always needs data, an empty text would give a frame without a length byte
    var text = (params.value || " ").substr(0, 32);
    return asciiToBytes(text, text.length);
});
//# sourceMappingURL=setDisplayString.js.map
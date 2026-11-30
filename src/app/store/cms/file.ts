import * as app_globals from '../../app.globals'
import * as string_helpers from "../../shared/helpers/string.helpers"
import {EntRefStruct} from "./ent-ref-struct"
import {FileVariant} from "../commons/file-variant"
import {SysInfo} from "../commons/sys-info"

// @tpm-schematics:start-region("top-file-section")
// @tpm-schematics:end-region("top-file-section")

// @tpm-schematics:start-region("endpoint-config-section")

export const FileEndpointConfig = {
  // Put in here your configs.....
  query: `${app_globals.APP_CONFIG_CONST.apiBaseUrl}/core/{0}/{1}/{2}/{3}/files/{4}/rows`,
  postByCategory: `${app_globals.APP_CONFIG_CONST.apiBaseUrl}/core/{0}/{1}/{2}/{3}/files/{4}`,
};

// @tpm-schematics:end-region("endpoint-config-section")

export interface File {
_id: string
fn: string
descr: string
role: string
ent_refs: EntRefStruct[]
metadata: any
vrnts: FileVariant[]
sys_info: SysInfo

// @tpm-schematics:start-region("interface-section")
// @tpm-schematics:end-region("interface-section")
}

export interface FileDSQueryResponse {
    records: number
    data: File[]
}

export class FileDSQueryFilter {
    ssearch: string = ""
    // @tpm-schematics:start-region("ds-query-filters-section")
    // @tpm-schematics:end-region("ds-query-filters-section")
}

type Params = {
    [key: string]: any;
};

export function NewFileDSQueryFilter(params: Params) :  FileDSQueryFilter {
    return {
        ssearch: params['ssearch'],
        // @tpm-schematics:start-region("new-ds-query-filters-section")
        // example: status: params['status'],
        // @tpm-schematics:end-region("new-ds-query-filters-section")
    }
}


// @tpm-schematics:start-region("bottom-file-section")

export interface FileDTO {
    oId?: string
    fileName?: string
    contentType?: string
    container?: string
    url?: string
    width?: number
    height?: number
    metadata?: any
    sysInfo?: SysInfo
}

// @tpm-schematics:end-region("bottom-file-section")

___INFO___

{
  "type": "CLIENT",
  "id": "cvt_temp_public_id",
  "version": 1,
  "securityGroups": [],
  "displayName": "Cliente CAPI La Baja",
  "brand": {
    "id": "brand_dummy",
    "displayName": ""
  },
  "description": "Recibe en /ev los eventos de Meta que manda la web con consentimiento. No guarda cookies.",
  "containerContexts": [
    "SERVER"
  ]
}


___TEMPLATE_PARAMETERS___

[]


___SANDBOXED_JS_FOR_SERVER___

const claimRequest = require('claimRequest');
const getRemoteAddress = require('getRemoteAddress');
const getRequestBody = require('getRequestBody');
const getRequestHeader = require('getRequestHeader');
const getRequestMethod = require('getRequestMethod');
const getRequestPath = require('getRequestPath');
const getType = require('getType');
const JSON = require('JSON');
const returnResponse = require('returnResponse');
const runContainer = require('runContainer');
const setResponseHeader = require('setResponseHeader');
const setResponseStatus = require('setResponseStatus');

const ORIGENES = [
  'https://www.labajamarisqueriamexicana.com',
  'https://labajamarisqueriamexicana.com'
];
const EVENTOS = ['PageView', 'Schedule', 'Contact'];

if (getRequestPath() === '/ev') {
  claimRequest();
  const origen = getRequestHeader('origin');
  if (ORIGENES.indexOf(origen) === -1) {
    responder(403);
  } else {
    setResponseHeader('Access-Control-Allow-Origin', origen);
    setResponseHeader('Access-Control-Allow-Credentials', 'true');
    setResponseHeader('Cache-Control', 'no-store');
    if (getRequestMethod() !== 'POST') {
      responder(405);
    } else {
      procesar();
    }
  }
}

function responder(codigo) {
  setResponseStatus(codigo);
  returnResponse();
}

function procesar() {
  const cuerpo = JSON.parse(getRequestBody() || '{}');
  if (getType(cuerpo) !== 'object' || cuerpo.consent_ad !== 'granted' ||
      EVENTOS.indexOf(cuerpo.event_name) === -1 || !cuerpo.event_id) {
    responder(400);
    return;
  }
  const evento = {
    event_name: cuerpo.event_name,
    event_id: cuerpo.event_id,
    consent_ad: 'granted',
    action_source: 'website',
    page_location: cuerpo.page_location,
    page_referrer: cuerpo.page_referrer,
    ip_override: getRemoteAddress(),
    user_agent: getRequestHeader('user-agent')
  };
  if (cuerpo.fbp) evento['x-fb-ck-fbp'] = cuerpo.fbp;
  if (cuerpo.fbc) evento['x-fb-ck-fbc'] = cuerpo.fbc;
  runContainer(evento, () => {
    responder(204);
  });
}


___SERVER_PERMISSIONS___

[
  {
    "instance": {
      "key": {"publicId": "read_request", "versionId": "1"},
      "param": [
        {"key": "requestAccess", "value": {"type": 1, "string": "any"}},
        {"key": "headerAccess", "value": {"type": 1, "string": "any"}},
        {"key": "queryParameterAccess", "value": {"type": 1, "string": "any"}}
      ]
    },
    "clientAnnotations": {"isEditedByUser": true},
    "isRequired": true
  },
  {
    "instance": {
      "key": {"publicId": "return_response", "versionId": "1"},
      "param": []
    },
    "isRequired": true
  },
  {
    "instance": {
      "key": {"publicId": "access_response", "versionId": "1"},
      "param": [
        {"key": "writeResponseAccess", "value": {"type": 1, "string": "any"}},
        {"key": "writeHeaderAccess", "value": {"type": 1, "string": "specific"}}
      ]
    },
    "clientAnnotations": {"isEditedByUser": true},
    "isRequired": true
  },
  {
    "instance": {
      "key": {"publicId": "run_container", "versionId": "1"},
      "param": []
    },
    "isRequired": true
  }
]


___TESTS___

scenarios: []


___NOTES___

Contenedor server de La Baja. Repo comind, clientes/la-baja/gtm/.

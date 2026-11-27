import axios from 'axios';
import qs from 'qs';

const API_BASE = import.meta.env.REACT_APP_API_BASE || '';
const API_KEY  = import.meta.env.REACT_APP_API_KEY;
const APP      = import.meta.env.REACT_APP_APP || 'paths';

// Since BraDypUS v5.9.0 the API is application-scoped in the URL: `/{app}/api/…`.
// The `?app=` query parameter was removed; the API key alone identifies the app.
// The key must be sent as `Authorization: Bearer <key>`: the `?api_key=` query
// parameter and the `X-API-Key` header are rejected with 401 `unauthenticated`.

const api = axios.create({
  baseURL: `${API_BASE}/${APP}/api`,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${API_KEY}`,
  },
  // encodeValuesOnly: keys keep their readable brackets, but values MUST be encoded:
  // raw `&`, `#`, `+`, `%` corrupt the query and raw line breaks are dropped by URL parsing
  paramsSerializer: params => qs.stringify(params, { arrayFormat: 'brackets', encodeValuesOnly: true }),
});

const onError = (err, cb) => {
  const msg = err?.response?.data?.code || err?.response?.data?.detail || err.message || 'Network error';
  console.error('[Database]', msg);
  cb({ status: 'error', detail: msg });
};

// `columns` (array of field names, no table prefix) limits the fields returned
// for every record; when empty the server applies the table's default preview.
const listParams = (extra, page, columns) => ({
  page: page || 1,
  ...(columns && columns.length ? { columns: columns.join(',') } : {}),
  ...extra
});

const fieldName = fld => fld.includes(':') ? fld.split(':')[1] : fld;

const buildFilter = (tb, fld, op, val) => {
  if (fld.includes(':')) {
    const [fldTb, fldName] = fld.split(':');
    if (fldTb !== tb) {
      return { [fldTb]: { [fldName]: { [op]: val } } };
    }
    return { [fldName]: { [op]: val } };
  }
  return { [fld]: { [op]: val } };
};

export default class Database {

  // Image presets are defined by an administrator in the app's settings (System
  // configuration → App settings → Images), all WebP, all with "Who may be sent it:
  // anyone, for files marked public":
  //   thumb  200 x 200, fit inside   (always exists)
  //   card   ~800 px wide, fit inside  (record sidebar, ~2x retina)
  //   full   ~2000 px, fit inside      (full-size view in the modal)
  // Since BraDypUS 5.30 files are addressed by their `uuid` (the integer id is not an
  // address) and the original is never sent to anonymous visitors, so the site shows
  // derived versions only: a file appears here when it is marked public.
  static get IMAGE_PRESETS() {
    return { thumb: 'thumb', card: 'card', full: 'full' };
  }

  // URL of a derived version of a file attached to a record. The route is public and
  // answers 404 when the preset does not exist or the file is not public, so callers
  // fall back to a smaller preset (see PreviewModal).
  static getFileUrl(file, preset) {
    return `${API_BASE}/${APP}/api/file/${preset}/${file.uuid}.webp`;
  }

  static getApp() {
    return APP;
  }

  static getOne(tb, id, cb) {
    api.get(`/record/${tb}/${id}`)
      .then(res => cb(res.data))
      .catch(err => onError(err, cb));
  }

  static getAll(tb, page, cb, columns) {
    api.get(`/records/${tb}`, { params: listParams({}, page, columns) })
      .then(res => cb(res.data))
      .catch(err => onError(err, cb));
  }

  static getSimple(tb, fld, val, strict, page, cb) {
    const op = strict ? '_eq' : '_icontains';
    const filter = buildFilter(tb, fld, op, val);
    api.get(`/records/${tb}`, { params: listParams({ filter }, page) })
      .then(res => cb(res.data))
      .catch(err => onError(err, cb));
  }

  static getAdv(tb, rows, page, cb, columns) {
    const entries = Object.values(rows).filter(r => r.f && r.v !== '');
    const hasOr = entries.some(r => r.c === 'OR');
    let filter;
    if (hasOr) {
      filter = { _or: entries.map(r => buildFilter(tb, r.f, r.o, r.v)) };
    } else {
      filter = { _and: entries.map(r => buildFilter(tb, r.f, r.o, r.v)) };
    }
    api.get(`/records/${tb}`, { params: listParams({ filter }, page, columns) })
      .then(res => cb(res.data))
      .catch(err => onError(err, cb));
  }

  // `filter` is a ready-made API filter object (record links, backlinks)
  static getFiltered(tb, filter, page, cb, columns) {
    api.get(`/records/${tb}`, { params: listParams({ filter }, page, columns) })
      .then(res => cb(res.data))
      .catch(err => onError(err, cb));
  }

  static getStr(tb, string, page, cb) {
    api.get(`/records/${tb}`, { params: listParams({ search: string }, page) })
      .then(res => cb(res.data))
      .catch(err => onError(err, cb));
  }

  static getUniqueVal(tb, fld, string, cb) {
    // bdus >= the release adding `q`/`limit`: substring match + cap done server-side
    // (older servers ignore both and return every distinct value)
    api.get(`/search/${tb}/values`, { params: { fld, q: string, limit: 50 } })
      .then(res => cb(res.data.values || []))
      .catch(() => cb([]));
  }

  static inspect(tb, cb) {
    api.get(`/search/${tb}/config`)
      .then(res => {
        const fields = {};
        (res.data.fields || []).forEach(f => { fields[f.value] = { label: f.label }; });
        cb({ fields });
      })
      .catch(err => onError(err, e => cb({ fields: {}, error: e.detail })));
  }

  static getSaved(grp, queryKey, page, cb, columns) {
    const SavedQueries = require('../SavedQueries').default;
    const query = SavedQueries[grp]?.[queryKey];
    if (!query) {
      cb({ status: 'error', detail: `No saved query: ${grp}.${queryKey}` });
      return;
    }
    api.get(`/records/${grp}`, { params: listParams({ filter: query.filter }, page, columns) })
      .then(res => cb(res.data))
      .catch(err => onError(err, cb));
  }

  static getPlaces(filter, cb) {
    const params = { tb: 'places' };
    if (filter) params.filter = filter;
    api.get('/geoface', { params })
      .then(res => {
        const gj = res.data.geojson;
        if (!gj) { cb(null); return; }
        cb(typeof gj === 'string' ? JSON.parse(gj) : gj);
      })
      .catch(err => onError(err, cb));
  }

  static getMsPlaces(msFilter, cb) {
    const filter = msFilter ? { m_msplaces: { manuscripts: msFilter } } : null;
    Database.getPlaces(filter, cb);
  }

  static getData(url, params, cb) {
    cb({ status: 'error', detail: 'ShortSQL not supported in v5' });
  }
}

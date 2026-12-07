// Logs one line per offer-button click so counts can be read from Vercel runtime logs.
module.exports = function (req, res) {
  var q = req.query || {};
  console.log('CTA_CLICK ' + JSON.stringify({
    offer: String(q.o || '').slice(0, 30),
    button: String(q.b || '').slice(0, 30),
    ref: String(req.headers.referer || '').slice(0, 120)
  }));
  res.statusCode = 204;
  res.end();
};

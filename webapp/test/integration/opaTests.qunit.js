/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["dashboard/html/test/integration/AllJourneys"
], function () {
	QUnit.start();
});

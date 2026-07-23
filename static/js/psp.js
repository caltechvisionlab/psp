// Minimal vanilla-JS tab switcher for Bulma-style tabs.
// Each tab group is wrapped in a container with class "js-tabs"; tab <li>
// elements carry a data-target matching the id of a sibling ".tab-pane".
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.js-tabs').forEach(function (group) {
    var tabItems = group.querySelectorAll('.tabs li');
    var panes = group.querySelectorAll('.tab-pane');

    tabItems.forEach(function (item) {
      item.addEventListener('click', function () {
        tabItems.forEach(function (i) { i.classList.remove('is-active'); });
        panes.forEach(function (p) { p.style.display = 'none'; });

        item.classList.add('is-active');
        var target = group.querySelector('#' + item.getAttribute('data-target'));
        if (target) { target.style.display = ''; }
      });
    });
  });
});

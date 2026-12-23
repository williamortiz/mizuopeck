(function ($) {
  'use strict';

  var GALLERIES = {
    'on-set': [
      { src: 'img/sizes/l/image1.jpg', title: 'Studio Portrait I' },
      { src: 'img/sizes/l/image5.jpg', title: 'Editorial Studio Portrait' },
      { src: 'img/sizes/l/image6.jpg', title: 'Close-Up Editorial' },
      { src: 'img/sizes/l/image7.jpg', title: 'Full Editorial Portrait' },
      { src: 'img/press/mm1.png', title: 'Meter Maid — Short Film' },
      { src: 'img/press/pom.jpg', title: 'Peace of Mind — Short Film' },
      { src: 'img/press/mm.jpg', title: 'Magritte Moment — Short Film' },
      { src: 'img/press/gr1.jpg', title: 'Goddess Rocket — Part 1' },
      { src: 'img/press/gr2.jpg', title: 'Goddess Rocket — Part 2' },
      { src: 'img/press/gr3.jpg', title: 'Goddess Rocket — Part 3' }
    ],
    'on-screen': [
      { src: 'img/press/ms.jpg', title: 'Madam Secretary (CBS)' },
      { src: 'img/press/ds2.jpg', title: 'The Daily Show (Comedy Central)' },
      { src: 'img/press/witchblade.jpg', title: 'Witchblade (WB)' },
      { src: 'img/press/Chevy.jpg', title: 'Chevrolet EV Commercial' },
      { src: 'img/press/comcast.jpg', title: 'Comcast Business Commercial' },
      { src: 'img/press/cc.jpg', title: 'Comedy Central Commercial' },
      { src: 'img/press/nycarts.jpg', title: 'NYC-ARTS (PBS / WNET)' },
      { src: 'img/press/mm1.png', title: 'Meter Maid' },
      { src: 'img/press/pom.jpg', title: 'Peace of Mind' },
      { src: 'img/press/mm.jpg', title: 'Magritte Moment' },
      { src: 'img/press/gr1.jpg', title: 'Goddess Rocket — Part 1' },
      { src: 'img/press/gr2.jpg', title: 'Goddess Rocket — Part 2' }
    ],
    'modeling': [
      { src: 'img/sizes/l/image1.jpg', title: 'Studio Portrait I' },
      { src: 'img/sizes/l/image2.jpg', title: 'Classic Headshot' },
      { src: 'img/sizes/l/image3.jpg', title: 'Monochrome Hat Editorial' },
      { src: 'img/sizes/l/image4.jpg', title: 'Soft Daylight Portrait' },
      { src: 'img/sizes/l/image5.jpg', title: 'Editorial Studio Portrait' },
      { src: 'img/sizes/l/image6.jpg', title: 'Close-Up Editorial' },
      { src: 'img/sizes/l/image7.jpg', title: 'Full Editorial Portrait' },
      { src: 'img/press/citymag.jpg', title: 'City Magazine Feature' },
      { src: 'img/press/spread-art.jpg', title: 'Spread Art & Culture Magazine' },
      { src: 'img/press/Cliche.jpg', title: 'Cliché Magazine Feature' }
    ],
    'events': [
      { src: 'img/press/sith_1.jpg', title: 'Stars in the House — Live Interview' },
      { src: 'img/press/gdn.jpg', title: 'Good Day New York' },
      { src: 'img/press/bts.jpg', title: 'The Better Show' },
      { src: 'img/press/SS.jpg', title: 'Screen Slam' },
      { src: 'img/press/bv.jpg', title: 'Watch What Happens Live (Bravo)' },
      { src: 'img/press/TLT.jpg', title: 'Loesch Twins Interview' },
      { src: 'img/press/GA.jpg', title: 'Gen Art Film Festival (Getty Images)' },
      { src: 'img/press/CT.jpg', title: 'CT Style' },
      { src: 'img/press/nycarts.jpg', title: 'NYC-ARTS' },
      { src: 'img/press/jt.jpg', title: 'The Japan Times' },
      { src: 'img/press/bs.jpg', title: 'Backstage Interview' }
    ]
  };

  window.renderLocalGallery = function (category) {
    var photos = GALLERIES[category] || GALLERIES['on-set'];
    var $gallery = $('.gallery');
    var $container = $gallery.find('.gallery-container');
    var $spinner = $gallery.find('.spinner-wrapper');

    $container.empty();

    $.each(photos, function (_, photo) {
      var $img = $('<img>', {
        'class': 'thumb img-thumbnail img-responsive',
        src: photo.src,
        alt: photo.title,
        loading: 'lazy'
      });

      var $link = $('<a>', {
        'class': 'thumb-link',
        href: photo.src,
        title: photo.title,
        'data-gallery': ''
      }).append($img);

      var $col = $('<div>', {
        'class': 'col-lg-3 col-md-3 col-sm-4 col-xs-6 thumb-col'
      }).append($link);

      $container.append($col);
    });

    $spinner.hide();
  };
})(jQuery);

use azr_core::{
    i18n::{self, Lang},
    settings::Settings,
};

#[test]
fn vietnamese_translation_remains_available_and_english_is_default() {
    let vi = Lang::parse("vi").expect("Vietnamese locale");
    assert_eq!(Settings::default().lang, Lang::En);
    assert_eq!(Lang::ALL[0], Lang::En);
    assert_eq!(vi.key(), "vi");
    assert_eq!(Lang::parse("id"), Some(Lang::Id));
    assert_eq!(i18n::tr(vi, "Settings"), "Cài đặt");
    assert_eq!(i18n::tr(Lang::En, "Settings"), "Settings");
    assert_eq!(i18n::month_name(vi, 11, "November"), "Tháng 11");
    assert_eq!(i18n::weekday_labels(vi, true, [""; 7])[0], "T2");
    assert_eq!(
        azr_core::notch::glance::date_label(2026, 11, 19, vi),
        "T5, 19 Th11"
    );
    assert_eq!(
        azr_core::notch::glance::date_label(2026, 12, 19, vi),
        "T7, 19 Th12"
    );
    assert_eq!(
        azr_core::notch::glance::date_label(2026, 11, 19, Lang::En),
        "Thu, 19 Nov"
    );
}

#[test]
fn indonesian_translation_is_available_and_complete() {
    let id = Lang::parse("id").expect("Indonesian locale");
    assert_eq!(id.key(), "id");
    assert_eq!(i18n::tr(id, "Settings"), "Pengaturan");
    assert_eq!(
        i18n::tr(id, "Dock hide delay (Smart mode)"),
        "Tunda sembunyi Dock (mode Pintar)"
    );
    assert_eq!(
        i18n::tr(id, "Show Dock only on hover"),
        "Tampilkan Dock hanya saat hover"
    );
    assert_eq!(i18n::tr(id, "Check for updates"), "Periksa pembaruan");
    assert_eq!(i18n::tr(id, "not a real key"), "not a real key");
    assert!(i18n::is_known("Settings"));
    assert!(i18n::is_known("Pengaturan") == false);
    assert_eq!(i18n::month_name(id, 8, "August"), "Agustus");
    assert_eq!(
        i18n::weekday_labels(id, true, [""; 7]),
        ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
    );
    assert_eq!(
        azr_core::notch::glance::date_label(2026, 11, 19, id),
        "Kam, 19 Nov"
    );
    assert_eq!(azr_core::notch::glance::greeting(8, id), "Selamat pagi");
    assert_eq!(azr_core::notch::glance::greeting(22, id), "Selamat malam");
}

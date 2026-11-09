import unittest
from scripts.audit import Page

class RenderedHtmlAuditTests(unittest.TestCase):
    def test_excludes_embedded_hydration_script_from_headings(self):
        page=Page();page.feed('<h1>SEO <span>&amp; social</span></h1><script>self.data="<h1>not a heading</h1>"</script>')
        self.assertEqual(page.headings,[{'level':1,'text':'SEO & social'}])

    def test_reads_streamed_metadata(self):
        page=Page();page.feed('<body><h1>Services</h1><meta name="description" content="SEO &amp; social"><link rel="canonical" href="https://jiomarketing.in/services"></body>')
        self.assertEqual(page.canonical,'https://jiomarketing.in/services')
        self.assertEqual(page.meta['description'],['SEO & social'])

    def test_parses_json_ld_and_flags_invalid_json(self):
        page=Page();page.feed('<script type="application/ld+json">{"@context":"https://schema.org","@graph":[]}</script><script type="application/ld+json">{broken}</script>')
        self.assertEqual(page.schema[0]['@context'],'https://schema.org')
        self.assertTrue(page.schema[1]['invalidJSON'])

    def test_keeps_empty_decorative_alt_and_intrinsic_dimensions(self):
        page=Page();page.feed('<img src="/logo.png" alt="" width="174" height="97">')
        self.assertEqual(page.images[0]['alt'],'')
        self.assertEqual(page.images[0]['width'],'174')

if __name__=='__main__':unittest.main()

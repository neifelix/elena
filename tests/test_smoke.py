import unittest


def saudacao():
    return "AMBIENTE DE TESTES DO GITHUB OK"


class TesteInicial(unittest.TestCase):
    def test_saudacao(self):
        self.assertEqual(saudacao(), "AMBIENTE DE TESTES DO GITHUB OK")

    def test_texto_nao_vazio(self):
        self.assertTrue(saudacao().strip())


if __name__ == "__main__":
    unittest.main()

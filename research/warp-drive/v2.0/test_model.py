"""Regression checks for the mathematical diagnostic, not a propulsion experiment."""
import unittest, math, json, hashlib
from model import model, adapt, R

class TestModel(unittest.TestCase):
    def test_equilibrium(self):
        self.assertEqual(model(1)['W'], 0)
    def test_threshold(self):
        self.assertAlmostEqual(model(1+1/R)['beta'], 1)
    def test_wall_thickness(self):
        self.assertLess(model(2)['wall_energy_J_m3'], 0)
        self.assertAlmostEqual(model(2,delta=2)['wall_energy_J_m3']/model(2)['wall_energy_J_m3'], .25)
    def test_zero_coupling(self):
        self.assertEqual(model(2,kappa=0)['wall_energy_J_m3'], 0)
    def test_quantum(self):
        self.assertAlmostEqual(model(1+.5/R)['quantum_p1'], 1)
    def test_magnetic_scaling(self):
        self.assertAlmostEqual(model(2,B=20)['magnetic_energy_J_m3']/model(2,B=10)['magnetic_energy_J_m3'], 4)
    def test_controller_and_integrity(self):
        for target in (-1,0,.5,2):
            records=adapt(target,30)
            self.assertTrue(math.isclose(abs(records[-1]['score']),abs(target)*.75**30,rel_tol=1e-9,abs_tol=1e-14))
            for row in records:
                payload={k:v for k,v in row.items() if k!='checksum'}
                self.assertEqual(hashlib.sha256(json.dumps(payload,sort_keys=True).encode()).hexdigest()[:16],row['checksum'])

if __name__=='__main__':
    unittest.main(verbosity=2)

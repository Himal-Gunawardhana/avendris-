import { useParams, Navigate } from 'react-router-dom';
import ProgramDetail from '../components/ProgramDetail';
import { programsData } from '../data/programsData';

const ProgramPage = () => {
  const { id } = useParams();
  const program = programsData[id];

  if (!program) {
    return <Navigate to="/programs" replace />;
  }

  return <ProgramDetail {...program} />;
};

export default ProgramPage;

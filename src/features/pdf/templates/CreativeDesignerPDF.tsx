import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  Image,
} from '@react-pdf/renderer';
import { type TemplatePDFProps } from '@/features/templates/types';
import { type TemplateColors } from '@/features/templates/types';
import { getTemplate } from '@/features/templates/registry';

const createStyles = (colors: TemplateColors) => StyleSheet.create({
  page: {
    padding: 0,
    fontSize: 11,
    fontFamily: 'Helvetica',
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    padding: 30,
    marginBottom: 25,
    flexDirection: 'row',
    gap: 20,
  },
  headerContent: {
    flex: 1,
  },
  profilePhoto: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    objectFit: 'cover',
    border: '3pt solid rgba(255, 255, 255, 0.5)',
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 150,
    height: 150,
    backgroundColor: colors.accent || colors.primary,
    opacity: 0.3,
    borderBottomLeftRadius: 100,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 12,
  },
  contactInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    fontSize: 9,
    color: '#ffffff',
  },
  content: {
    paddingHorizontal: 40,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
    paddingBottom: 5,
    borderBottom: `2pt solid ${colors.primary}20`,
  },
  summary: {
    fontSize: 11,
    lineHeight: 1.6,
    color: colors.text,
    textAlign: 'justify',
    backgroundColor: `${colors.accent || colors.primary}10`,
    padding: 12,
    borderRadius: 8,
    borderLeft: `4pt solid ${colors.accent || colors.primary}`,
  },
  experienceItem: {
    marginBottom: 15,
    paddingLeft: 15,
    borderLeft: `3pt solid ${colors.accent || colors.primary}`,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  jobTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.accent || colors.primary,
  },
  company: {
    fontSize: 11,
    color: colors.text,
    marginBottom: 3,
  },
  dateRange: {
    fontSize: 9,
    color: colors.secondary,
    backgroundColor: `${colors.primary}15`,
    padding: '3 8',
    borderRadius: 4,
  },
  description: {
    fontSize: 10,
    lineHeight: 1.5,
    color: colors.text,
    marginTop: 4,
  },
  achievements: {
    marginTop: 6,
    backgroundColor: `${colors.accent || colors.primary}10`,
    padding: 8,
    borderRadius: 4,
  },
  achievement: {
    fontSize: 10,
    color: colors.text,
    marginBottom: 3,
    paddingLeft: 10,
  },
  projectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  projectCard: {
    width: '48%',
    backgroundColor: `${colors.primary}10`,
    padding: 12,
    borderRadius: 8,
    borderTop: `3pt solid ${colors.primary}`,
  },
  projectName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  projectDescription: {
    fontSize: 9,
    color: colors.text,
    lineHeight: 1.4,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillTag: {
    backgroundColor: `${colors.accent || colors.primary}15`,
    color: colors.text,
    padding: '6 12',
    borderRadius: 15,
    fontSize: 10,
    fontWeight: 'bold',
    border: `1pt solid ${colors.accent || colors.primary}`,
  },
  twoColumn: {
    flexDirection: 'row',
    gap: 20,
  },
  column: {
    flex: 1,
  },
});

export const CreativeDesignerPDF = ({ data, customColors }: TemplatePDFProps) => {
  const { personalInfo, summary, experience, education, skills, languages, projects, certifications } = data;

  // Usar colores personalizados o los de la plantilla
  const template = getTemplate('creative-designer');
  const colors = customColors || template.config.colors;
  const styles = createStyles(colors);

  const formatDateRange = (start: string, end?: string, isCurrent?: boolean) => {
    const formatDate = (dateStr: string) => {
      const date = new Date(dateStr);
      return date.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
    };

    const startFormatted = formatDate(start);
    const endFormatted = end && !isCurrent ? formatDate(end) : 'Presente';
    return `${startFormatted} - ${endFormatted}`;
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Creative Header */}
        <View style={styles.header}>
          <View style={styles.headerGradient} />
          {personalInfo.photo && (
            <Image src={personalInfo.photo} style={styles.profilePhoto} />
          )}
          <View style={styles.headerContent}>
            <Text style={styles.name}>
              {personalInfo.firstName} {personalInfo.lastName}
            </Text>
            {personalInfo.title && <Text style={styles.title}>{personalInfo.title}</Text>}
            <View style={styles.contactInfo}>
              {personalInfo.email && <Text>{personalInfo.email}</Text>}
              {personalInfo.phone && <Text>{personalInfo.phone}</Text>}
              {personalInfo.location && <Text>{personalInfo.location}</Text>}
              {personalInfo.website && <Text>{personalInfo.website}</Text>}
            </View>
          </View>
        </View>

        <View style={styles.content}>
          {/* Summary */}
          {summary && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sobre Mí</Text>
              <Text style={styles.summary}>{summary}</Text>
            </View>
          )}

          {/* Projects - destacados primero para perfil creativo */}
          {projects && projects.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Proyectos Destacados</Text>
              <View style={styles.projectsGrid}>
                {projects.slice(0, 4).map((project) => (
                  <View key={project.id} style={styles.projectCard}>
                    <Text style={styles.projectName}>{project.name}</Text>
                    <Text style={styles.projectDescription}>{project.description}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Experiencia</Text>
              {experience.map((exp) => (
                <View key={exp.id} style={styles.experienceItem}>
                  <View style={styles.jobHeader}>
                    <View>
                      <Text style={styles.jobTitle}>{exp.position}</Text>
                      <Text style={styles.company}>{exp.company}</Text>
                    </View>
                    <Text style={styles.dateRange}>
                      {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                    </Text>
                  </View>
                  <Text style={styles.description}>{exp.description}</Text>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <View style={styles.achievements}>
                      {exp.achievements.map((achievement, idx) => (
                        <Text key={idx} style={styles.achievement}>
                          • {achievement}
                        </Text>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* Skills & Education - Two columns */}
          <View style={styles.twoColumn}>
            {/* Skills */}
            {skills.length > 0 && (
              <View style={[styles.section, styles.column]}>
                <Text style={styles.sectionTitle}>Habilidades</Text>
                <View style={styles.skillsContainer}>
                  {skills.map((skill) => (
                    <View key={skill.id} style={styles.skillTag}>
                      <Text>{skill.name}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Education */}
            {education.length > 0 && (
              <View style={[styles.section, styles.column]}>
                <Text style={styles.sectionTitle}>Educación</Text>
                {education.map((edu) => (
                  <View key={edu.id} style={{ marginBottom: 10 }}>
                    <Text style={styles.jobTitle}>
                      {edu.degree} en {edu.field}
                    </Text>
                    <Text style={styles.company}>{edu.institution}</Text>
                    <Text style={styles.description}>
                      {formatDateRange(edu.startDate, edu.endDate, edu.isCurrent)}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};
